// ---------------------------------------------------------------------
// <copyright file="vite.config.js" company="Jobringer">
// Copyright (c) Jobringer. All rights reserved.
// </copyright>
// --------------------------------------------------------------------

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})

