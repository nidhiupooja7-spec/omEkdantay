import multer from 'multer'

/* eslint-disable no-unused-vars */
export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
}

export const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || err.status || 500
  let message = err.message || 'Something went wrong on the server.'

  if (err instanceof multer.MulterError) {
    status = 400
    message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Image is too large. Maximum allowed size is 5 MB.'
        : `Upload failed: ${err.message}`
  }

  if (err.name === 'ValidationError' && err.errors) {
    status = 400
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(' ')
  }

  if (err.code === 11000) {
    status = 409
    message = 'A record with the same unique value already exists.'
  }

  if (status >= 500) {
    console.error('[server]', err)
  }

  res.status(status).json({ message })
}
