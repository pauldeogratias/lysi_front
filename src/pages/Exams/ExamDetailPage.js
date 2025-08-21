import React from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';

function ExamDetailPage() {
  const { id } = useParams();
  
  return (
    <Box>
      <Typography variant="h4">Exam Details</Typography>
      <Typography>Details for exam {id}</Typography>
    </Box>
  );
}

export default ExamDetailPage;