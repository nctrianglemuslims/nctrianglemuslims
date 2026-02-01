import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'

function NotFoundPage() {
  return (
    <div className="px-4 py-16 text-center md:px-6 lg:px-8">
      <h1 className="mb-6 text-6xl font-bold">404</h1>
      <h2 className="mb-4 text-2xl font-semibold">Page Not Found</h2>
      <p className="mx-auto mb-8 max-w-md text-muted-foreground">
        The page you are looking for doesn't exist or has been moved.
      </p>

      <Button asChild>
        <Link to="/">Return Home</Link>
      </Button>
    </div>
  )
}

export default NotFoundPage
