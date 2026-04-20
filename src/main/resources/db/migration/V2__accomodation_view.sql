CREATE VIEW accomodation_view AS
SELECT
    a.id AS id,
    a.name AS name,
    a.accommodation_category AS accommodation_category,
    a.num_rooms AS num_rooms,
    CONCAT(h.name, ' ', h.surname) AS host_full_name,
    c.name AS country_name
FROM accomodation a
         LEFT JOIN host h ON a.host_id = h.id
         LEFT JOIN country c ON h.country_id = c.id;