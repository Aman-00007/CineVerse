const fs = require('fs');
const path = require('path');
const { sequelize } = require('../config/database');
const { REAL_2026_MOVIES } = require('../services/movieData2026');

async function generateAndExecuteSql() {
  console.log('🔄 Connecting to PostgreSQL (port 4000, database: cineverse)...');
  await sequelize.authenticate();
  console.log('✅ Connected successfully!\n');

  const sqlStatements = [];
  sqlStatements.push('-- =========================================================================');
  sqlStatements.push('-- CINEVERSE 2026 MOVIES: DIRECT POSTGRESQL UPDATE QUERIES');
  sqlStatements.push('-- Generated automatically to update poster URLs, YouTube trailers & backdrops');
  sqlStatements.push('-- Run directly in pgAdmin Query Tool or terminal psql');
  sqlStatements.push('-- =========================================================================\n');

  let executedCount = 0;

  for (const movie of REAL_2026_MOVIES) {
    const titleEscaped = movie.title.replace(/'/g, "''");
    const posterEscaped = (movie.poster_url || '').replace(/'/g, "''");
    const trailerEscaped = (movie.trailer_url || '').replace(/'/g, "''");
    const backdropEscaped = (movie.backdrop_url || movie.banner_url || '').replace(/'/g, "''");
    const descEscaped = (movie.description || '').replace(/'/g, "''");

    const sql = `UPDATE movies
SET poster_url = '${posterEscaped}',
    trailer_url = '${trailerEscaped}',
    backdrop_url = '${backdropEscaped}',
    banner_url = '${backdropEscaped}',
    "updatedAt" = NOW()
WHERE title ILIKE '${titleEscaped}';\n`;

    sqlStatements.push(sql);

    // Execute raw query directly on PostgreSQL
    try {
      const [result, metadata] = await sequelize.query(sql);
      executedCount++;
      console.log(`✅ [SQL EXECUTED] Updated "${movie.title}"`);
    } catch (err) {
      console.error(`❌ Error updating "${movie.title}":`, err.message);
    }
  }

  const sqlFilePath = path.join(__dirname, 'update_all_movies.sql');
  fs.writeFileSync(sqlFilePath, sqlStatements.join('\n'), 'utf8');

  console.log(`\n🎉 Successfully executed ${executedCount} UPDATE SQL queries against PostgreSQL!`);
  console.log(`📄 Saved clean SQL script to: ${sqlFilePath}\n`);
}

generateAndExecuteSql()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Fatal execution error:', err);
    process.exit(1);
  });
