import React, { useState } from 'react';
import { Box, Button, Grid } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const changePage = (target) => {
    if (target === page) return;
    setDirection(target > page ? 1 : -1);
    setPage(target);
  };

  const variants = {
    enter: (dir) => ({ x: dir === 1 ? '100%' : '-100%', opacity: 0, scale: 0.98 }),
    center: { x: '0%', opacity: 1, scale: 1 },
    exit: (dir) => ({ x: dir === 1 ? '-100%' : '100%', opacity: 0, scale: 0.98 }),
  };

  return (
    <Box sx={{ color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <Grid container spacing={1} alignItems="center" justifyContent="center" sx={{ mt: 2 }}>
        <Grid item>
          <Button sx={{ fontSize: 24, px: 2, color: '#F6C90E' }} onClick={() => changePage(0)}>Home</Button>
        </Grid>
        <Grid item>
          <Button sx={{ fontSize: 24, px: 2, color: '#F6C90E' }} onClick={() => changePage(1)}>Blogs</Button>
        </Grid>
      </Grid>

      {/* container for the animated pages */}
      <Box sx={{ position: 'relative', width: '100%', height: '80vh', overflow: 'hidden', mt: 3 }}>
        <AnimatePresence custom={direction} mode="wait">
          {page === 0 ? (
            <motion.div
              key="page-0"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'red' }}>
                <Box component="span" sx={{ fontSize: 48, color: 'white' }}>one</Box>
              </Box>
            </motion.div>
          ) : (
            <motion.div
              key="page-1"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'blue' }}>
                <Box component="span" sx={{ fontSize: 48, color: 'white' }}>two</Box>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </Box>
  );
}
