-- =========================================================================
-- CINEVERSE 2026 MOVIES: DIRECT POSTGRESQL UPDATE QUERIES
-- Generated automatically to update poster URLs, YouTube trailers & backdrops
-- Run directly in pgAdmin Query Tool or terminal psql
-- =========================================================================

UPDATE movies
SET poster_url = 'https://image.tmdb.org/t/p/w500/gIClWRv5OSe8rl5Koi0AeUcCZ9Z.jpg',
    trailer_url = 'https://www.youtube.com/embed/9g3eP_F6Qv8',
    backdrop_url = 'https://image.tmdb.org/t/p/original/5jxesZtbjNtsDitSBvK1amtd7o2.jpg',
    banner_url = 'https://image.tmdb.org/t/p/original/5jxesZtbjNtsDitSBvK1amtd7o2.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Drishyam The Conclusion';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/2/2f/New_castle_of_the_Undersea_Devil.jpg',
    trailer_url = 'https://www.youtube.com/embed/n4p_yO1x_eI',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Doraemon: Castle of the Undersea Devil';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/b/bb/Hanu_Man_film_Release_poster.jpeg',
    trailer_url = 'https://www.youtube.com/embed/92U6Y9JbB2Y',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/4woSOUD0equAYzvwhWBHIJDCM88.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/4woSOUD0equAYzvwhWBHIJDCM88.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Hanuman Ansh';

UPDATE movies
SET poster_url = 'https://image.tmdb.org/t/p/w500/kXElm7wt2kAXEVwJqW4cFhP43nW.jpg',
    trailer_url = 'https://www.youtube.com/embed/Way9Dexny3w',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/eSVvx8xys2NuFhl8fevXt41wX7v.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/eSVvx8xys2NuFhl8fevXt41wX7v.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'The Vvaan - Force of the Forrest';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/3/36/Coraline_poster.jpg',
    trailer_url = 'https://www.youtube.com/embed/5FkXbL_j_c8',
    backdrop_url = 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=1600&auto=format&fit=crop&q=85',
    banner_url = 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=1600&auto=format&fit=crop&q=85',
    "updatedAt" = NOW()
WHERE title ILIKE 'Other Mommy';

UPDATE movies
SET poster_url = 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    trailer_url = 'https://www.youtube.com/embed/shW9i6k8cB0',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/zD5v1E4joAzFvmAEytt7fM3ivyT.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/zD5v1E4joAzFvmAEytt7fM3ivyT.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Spider-Man: Brand New Day';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/2/2d/Insidious_poster.jpg',
    trailer_url = 'https://www.youtube.com/embed/m_KkYt2Vj8s',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Insidious: Out of The Further';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/d/db/The_Menu_%282022_film%29.jpg',
    trailer_url = 'https://www.youtube.com/embed/6_d0zV5HjD4',
    backdrop_url = 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1600&auto=format&fit=crop&q=85',
    banner_url = 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1600&auto=format&fit=crop&q=85',
    "updatedAt" = NOW()
WHERE title ILIKE 'The Last Meal';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png',
    trailer_url = 'https://www.youtube.com/embed/4rgYUipGJNo',
    backdrop_url = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&auto=format&fit=crop&q=85',
    banner_url = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&auto=format&fit=crop&q=85',
    "updatedAt" = NOW()
WHERE title ILIKE 'The Social Reckoning';

UPDATE movies
SET poster_url = 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    trailer_url = 'https://www.youtube.com/embed/g3JUbgZXflM',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'The Paradise';

UPDATE movies
SET poster_url = 'https://image.tmdb.org/t/p/w500/pTmMxAHqX4vsIDE6HPPxOR0Q6TN.jpg',
    trailer_url = 'https://www.youtube.com/embed/xenOE1Tma0A',
    backdrop_url = 'https://image.tmdb.org/t/p/original/ownDZBS9ecoPbWjW5V5L8jknGF.jpg',
    banner_url = 'https://image.tmdb.org/t/p/original/ownDZBS9ecoPbWjW5V5L8jknGF.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Rajini: The Jailer 2';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/9/90/Animal_%282023_film%29_poster.jpg',
    trailer_url = 'https://www.youtube.com/embed/1kVK0mP_32Y',
    backdrop_url = 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1600&auto=format&fit=crop&q=85',
    banner_url = 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1600&auto=format&fit=crop&q=85',
    "updatedAt" = NOW()
WHERE title ILIKE 'Haiwaan';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/6/6f/War_official_poster.jpg',
    trailer_url = 'https://www.youtube.com/embed/g3JUbgZXflM',
    backdrop_url = 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1600&auto=format&fit=crop&q=85',
    banner_url = 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1600&auto=format&fit=crop&q=85',
    "updatedAt" = NOW()
WHERE title ILIKE 'War 2';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/0/0b/Toxic-_A_Fairy_Tale_for_Grown-Ups_poster.jpg',
    trailer_url = 'https://www.youtube.com/embed/kQDd1AhGIHk',
    backdrop_url = 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=1600&auto=format&fit=crop&q=85',
    banner_url = 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=1600&auto=format&fit=crop&q=85',
    "updatedAt" = NOW()
WHERE title ILIKE 'Toxic: A Fairy Tale for Grown-ups';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/4/48/Ramayana_Part_1_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled',
    trailer_url = 'https://www.youtube.com/embed/hJ5f_F53aQY',
    backdrop_url = 'https://image.tmdb.org/t/p/w1280/4woSOUD0equAYzvwhWBHIJDCM88.jpg',
    banner_url = 'https://image.tmdb.org/t/p/w1280/4woSOUD0equAYzvwhWBHIJDCM88.jpg',
    "updatedAt" = NOW()
WHERE title ILIKE 'Ramayana: Part 1';

UPDATE movies
SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/e/ee/Avengers_Doomsday_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled',
    trailer_url = 'https://www.youtube.com/embed/irVNGjRFZGk',
    backdrop_url = 'https://imgs.search.brave.com/koAHRz1Ow5vjuFox1OP379dtot7DFdMkv1g16YewuHY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cuZmlsbXNwb3RsaWdodC5uZXQvd3AtY29udGVudC91cGxvYWRzLzIwMjYvMDIvQXZlbmdlcnMtRG9vbXNkYXktQmFja2Ryb3AuanBn',
    banner_url = 'https://imgs.search.brave.com/koAHRz1Ow5vjuFox1OP379dtot7DFdMkv1g16YewuHY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cuZmlsbXNwb3RsaWdodC5uZXQvd3AtY29udGVudC91cGxvYWRzLzIwMjYvMDIvQXZlbmdlcnMtRG9vbXNkYXktQmFja2Ryb3AuanBn',
    "updatedAt" = NOW()
WHERE title ILIKE 'Avengers: Doomsday';
