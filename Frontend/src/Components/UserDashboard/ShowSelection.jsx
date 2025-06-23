import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Pagination
} from '@mui/material';
import { Navigate } from 'react-router-dom';

const ShowSelection = () => {
  const [selections, setSelections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const itemsPerPage = 3;

  const hasFetched = useRef(false);

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    console.error("Error parsing user from localStorage:", e);
  }

  const userId = user?.id;

  useEffect(() => {
    if (!userId || hasFetched.current) return;

    hasFetched.current = true;
    setLoading(true);

    axios
      .get(`http://localhost:3000/api/v1/exam/saved-selections/${userId}`)
      .then((res) => {
        if (res.data.success && Array.isArray(res.data.data)) {
          setSelections(res.data.data);
        } else {
          setSelections([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch data.");
        setLoading(false);
      });
  }, [userId]);

  if (!userId) return <Navigate to="/" replace />;
  console.log(selections);
  
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = selections.slice(startIndex, endIndex);
  const totalPages = Math.ceil(selections.length / itemsPerPage);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Saved Exam Selections
      </Typography>

      {loading && <CircularProgress />}
      {error && <Typography color="error">{error}</Typography>}

      {!loading && !error && selections.length === 0 && (
        <Typography>No selections found.</Typography>
      )}

      <Grid container spacing={3}>
        {currentItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.selection_id}>
            <Card sx={{ minHeight: 180 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Duty Type: {item.duty_type}
                </Typography>
                <Typography>Exam ID: {item.exam_id}</Typography>
                <Typography>
                  Exam Date: {new Date(item.exam_date).toLocaleDateString()}
                </Typography>
                <Typography>Session:{item.session}
                  {console.log(item.session)}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Created At: {new Date(item.created_at).toLocaleString()
                  }
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
          sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
           variant="outlined"
          shape="rounded"
        />
      )}
    </Container>
  );
};

export default ShowSelection;
