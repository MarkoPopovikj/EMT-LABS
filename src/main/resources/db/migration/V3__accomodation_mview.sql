CREATE MATERIALIZED VIEW accomodation_stats_mview AS
SELECT
    accommodation_category AS category,
    COUNT(id) AS total_accommodations,
    COALESCE(SUM(num_rooms), 0) AS total_rooms,
    ROUND(AVG(num_rooms), 2) AS avg_rooms
FROM accomodation
GROUP BY accommodation_category;