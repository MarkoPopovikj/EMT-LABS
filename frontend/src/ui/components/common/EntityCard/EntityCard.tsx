import { Card, CardActionArea, CardActions, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';

interface EntityCardProps {
  title: string;
  subtitle?: string;
  details?: ReactNode;
  to: string;
  actions?: ReactNode;
}

export default function EntityCard({ title, subtitle, details, to, actions }: EntityCardProps) {
  const navigate = useNavigate();
  return (
    <Card variant="outlined">
      <CardActionArea onClick={() => navigate(to)}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {subtitle}
            </Typography>
          )}
          {details}
        </CardContent>
      </CardActionArea>
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  );
}
