import { Card, CardContent } from '../components/ui/card'
import { Link } from 'react-router-dom'
const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLScM3D9XP3WfXRSfSpBZBV-8m_xVNNCckIgqS24E96jfeqfp9A/viewform";
const handleClick = () => {
  window.open(formUrl, '_blank');
};

export default function AddEventPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight">
              Add an Event
            </h1>
            <p className="text-muted-foreground">
              Help us keep our community calendar up-to-date by submitting your
              events. Please provide all the necessary details below.
            </p>
          </div>

          {/* Form Card */}
          <Card className="overflow-hidden">
            <CardContent className="">
              <div
                onClick={handleClick}
                style={{
                  borderRadius: '8px',
                  padding: '24px',
                  cursor: 'pointer',
                }}
              >
                {/* Form Title */}
                <h1 style={{ fontSize: '24px', margin: '0 0 8px' }}>
                  Feedback Form
                </h1>
                <p style={{ fontSize: '14px', margin: '0 0 24px' }}>
                  Help us improve our service
                </p>

                {/* Sample Questions */}
                <div style={{ marginBottom: '16px' }}>
                  <p style={{ margin: '0 0 8px', fontWeight: '500' }}>
                    Your name
                  </p>
                  <input
                    type="text"
                    placeholder="Enter your answer"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #d9d9d9',
                      borderRadius: '4px',
                      boxSizing: 'border-box',
                      fontSize: '13px',
                    }}
                    readOnly
                    onClick={handleClick} />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <p style={{ margin: '0 0 8px', fontWeight: '500' }}>
                    Your email
                  </p>
                  <input
                    type="email"
                    placeholder="Enter your answer"
                    onClick={handleClick}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #d9d9d9',
                      borderRadius: '4px',
                      boxSizing: 'border-box',
                      fontSize: '13px',
                    }}
                    readOnly
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <p style={{ margin: '0 0 8px', fontWeight: '500' }}>
                    Upload file (supported)
                  </p>
                  <div
                    style={{
                      border: '1px dashed #d9d9d9',
                      borderRadius: '4px',
                      padding: '24px 12px',
                      textAlign: 'center',
                      color: '#5f6368',
                      fontSize: '13px',
                    }}
                  >
                    Click to add file
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  style={{
                    backgroundColor: '#1a73e8',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '10px 24px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Submit
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <div className="mt-8 text-sm text-muted-foreground">
            <p>
              After submitting your event, our team will review it and approve
              it for listing on the community calendar.
            </p>
            <p className="mt-2">
              If you have any questions or need to make changes to a submitted
              event, please use our{' '}
              <Link
                to="/contact"
                className="text-primary underline hover:text-primary/80"
              >
                contact form
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
