import { Card, CardContent } from '../components/ui/card'
import { Link } from 'react-router-dom'

export default function ContactPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight">
              Contact Us
            </h1>
            <p className="text-muted-foreground">
              Have questions, feedback, or suggestions? We'd love to hear from
              you. Fill out the form below and we will get back to you as soon
              as possible.
            </p>
          </div>

          {/* Form Card */}
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSc-g2-80iwakL4Y8Ywr3Hx5hyhf6RnQjeIlggD19n0-QbqMHw/viewform?embedded=true"
                width="100%"
                height="800"
                frameBorder="0"
                title="Contact Form"
                className="border-0"
              >
                Loading…
              </iframe>
            </CardContent>
          </Card>

          {/* Additional Ways to Connect */}
          <div className="mt-8">
            <h2 className="mb-4 text-xl font-semibold">
              Other Ways to Connect
            </h2>
            <p className="text-muted-foreground">
              <Link
                to="https://chat.whatsapp.com/BpcWjQJQzMNGKwHTfJDEdw"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-primary hover:underline"
              >
                Join our WhatsApp community group
              </Link>{' '}
              to stay updated with local events and connect with other Muslims
              in the Triangle area.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
