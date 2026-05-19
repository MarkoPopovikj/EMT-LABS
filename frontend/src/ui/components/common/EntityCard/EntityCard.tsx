import { Card, CardActionArea, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';

interface EntityCardProps {
  title: string;
  subtitle?: string;
  details?: ReactNode;
  to: string;
}

export default function EntityCard({ title, subtitle, details, to }: EntityCardProps) {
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
    </Card>
  );
}
