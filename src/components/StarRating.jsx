// ---------------------------------------------------------------------
// <copyright file="StarRating.jsx" company="Jobringer">
// Copyright (c) Jobringer. All rights reserved.
// </copyright>
// --------------------------------------------------------------------

import { Star } from "lucide-react"
import { cn } from "../lib/utils"

function StarRating({ rating, onRatingChange, interactive = false }) {
  const handleStarClick = (value) => {
    if (interactive && onRatingChange) {
      onRatingChange(value.toString())
    }
  }

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((starValue) => {
        const isFilled = starValue <= parseInt(rating)
        return (
          <button
            key={starValue}
            type="button"
            onClick={() => handleStarClick(starValue)}
            disabled={!interactive}
            className={cn(
              "transition-colors duration-200",
              interactive && "cursor-pointer hover:scale-110",
              !interactive && "cursor-default"
            )}
          >
            <Star
              className={cn(
                "sm:h-5 sm:w-5 w-2  h-2",
                isFilled
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-200 text-gray-300"
              )}
            />
          </button>
        )
      })}
      {!interactive && (
        <span className="ml-2 text-sm text-muted-foreground">
          ({rating}/5)
        </span>
      )}
    </div>
  )
}

export default StarRating

