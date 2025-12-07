// ---------------------------------------------------------------------
// <copyright file="App.jsx" company="Jobringer">
// Copyright (c) Jobringer. All rights reserved.
// </copyright>
// --------------------------------------------------------------------

import { useState, useEffect } from 'react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Textarea } from './components/ui/textarea'
import { Label } from './components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './components/ui/dialog'
import StarRating from './components/StarRating'
import { Trash2 } from 'lucide-react'

const dummyReviews = [
  {
    id: Date.now().toString(),
    username: 'Prachi Shukla',
    comment: 'Excellent service and outstanding quality! Highly recommend this product to everyone. The customer support was also very helpful.',
    rating: '5',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleString()
  }
]

function App() {
  const [reviews, setReviews] = useState([])
  const [formData, setFormData] = useState({
    username: '',
    comment: '',
    rating: '1'
  })
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [reviewToDelete, setReviewToDelete] = useState(null)

  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews')
    const isInitialized = localStorage.getItem('reviewsInitialized')
    
    if (!isInitialized) {
      setReviews(dummyReviews)
      localStorage.setItem('reviews', JSON.stringify(dummyReviews))
      localStorage.setItem('reviewsInitialized', 'true')
    } else if (savedReviews) {
      try {
        const parsedReviews = JSON.parse(savedReviews)
        if (parsedReviews && parsedReviews.length > 0) {
          setReviews(parsedReviews)
        } else {
          setReviews([])
        }
      } catch (error) {
        console.error('Error loading reviews from localStorage:', error)
        setReviews([])
      }
    } else {
      setReviews([])
    }
  }, [])

  const getAvatarUrl = (username) => {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(username)}`
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRatingChange = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating: rating
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.username.trim() || !formData.comment.trim()) {
      alert('Please fill in all fields')
      return
    }

    const newReview = {
      id: Date.now().toString(),
      username: formData.username.trim(),
      comment: formData.comment.trim(),
      rating: formData.rating,
      timestamp: new Date().toLocaleString()
    }

    const updatedReviews = [newReview, ...reviews]
    setReviews(updatedReviews)
    localStorage.setItem('reviews', JSON.stringify(updatedReviews))

    setFormData({
      username: '',
      comment: '',
      rating: '1'
    })
  }

  const handleDeleteClick = (reviewId) => {
    setReviewToDelete(reviewId)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (reviewToDelete) {
      const updatedReviews = reviews.filter(review => review.id !== reviewToDelete)
      setReviews(updatedReviews)
      localStorage.setItem('reviews', JSON.stringify(updatedReviews))
    }
    setDeleteDialogOpen(false)
    setReviewToDelete(null)
  }

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false)
    setReviewToDelete(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-2 md:px-4 py-4 sm:py-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-8 text-center">
          Review System
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-8  lg:h-[calc(100vh-140px)]">
          <div className="flex-shrink-0 lg:w-[48%] lg:h-full lg:flex md:flex-col">
            <Card className="h-full flex flex-col md:max-h-full">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl sm:text-2xl">Submit a Review</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto md:overflow-y-auto">
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      type="text"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      placeholder="Enter your username"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comment">Comment</Label>
                    <Textarea
                      id="comment"
                      name="comment"
                      value={formData.comment}
                      onChange={handleInputChange}
                      rows="5"
                      placeholder="Write your review here..."
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Rating</Label>
                    <div className="pt-2">
                      <StarRating
                        rating={formData.rating}
                        onRatingChange={handleRatingChange}
                        interactive={true}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Review
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1 lg:w-[48%] lg:h-full lg:flex lg:flex-col min-h-0">
            <Card className="h-full flex flex-col md:max-h-full">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl sm:text-2xl">Reviews ({reviews.length})</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto px-3">
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No reviews yet. Be the first to leave a review!</p>
                    </div>
                  ) : (
                    reviews.map((review) => (
                      <Card key={review.id} className="hover:shadow-md transition-shadow duration-200 relative ">
                        <CardContent className="pt-4 sm:pt-6 px-2 sm:px-4">
                          <div className="flex items-start justify-between mb-3 sm:mb-4">
                            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                              <img
                                src={getAvatarUrl(review.username)}
                                alt={review.username}
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-foreground text-sm sm:text-base truncate">
                                  {review.username}
                                </h3>
                                <p className="text-xs text-muted-foreground">
                                  {review.timestamp}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <StarRating rating={review.rating} interactive={false} />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteClick(review.id)}
                                className="h-8 w-8 sm:h-10 sm:w-10 text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          <p className="text-foreground leading-relaxed text-sm sm:text-base">
                            {review.comment}
                          </p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Review</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this review? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={handleDeleteCancel}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
