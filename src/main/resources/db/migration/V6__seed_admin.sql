INSERT INTO app_user (username, password, name, surname, role)
VALUES ('admin', '$2a$10$w4kRN1yqEL18VWqaRgsv1u54Ri8jh2uL31D3RROASEupbvbRgSACO', 'Default', 'Admin', 'ROLE_ADMINISTRATOR')
ON CONFLICT (username) DO NOTHING;
