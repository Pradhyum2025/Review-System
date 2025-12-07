// ---------------------------------------------------------------------
// <copyright file="utils.js" company="Jobringer">
// Copyright (c) Jobringer. All rights reserved.
// </copyright>
// --------------------------------------------------------------------

import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

