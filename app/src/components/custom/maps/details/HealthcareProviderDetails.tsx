import { FaMapMarkerAlt, FaStethoscope } from 'react-icons/fa'
import { Card, CardContent } from '../../../../components/ui/card'
import { Badge } from '../../../../components/ui/badge'
import { Button } from '../../../../components/ui/button'
import { ExternalLink, Phone } from 'lucide-react'
import { HealthcareProvider } from '../../../../stores/healthcareProvidersStore'

interface HealthcareProviderDetailsProps {
  provider: HealthcareProvider
}

export function HealthcareProviderDetails({
  provider,
}: HealthcareProviderDetailsProps) {
  return (
    <div className="space-y-4 py-2">
      <Card>
        <CardContent>
          <div className="flex flex-col space-y-4">
            <div className="grid gap-3">
              <div className="flex items-start gap-3">
                <FaStethoscope className="mt-1 h-4 w-4 text-muted-foreground" />
                <div className="text-sm">
                  <p className="font-medium">Specialty</p>
                  {/* <Badge variant="secondary" className="mt-1">
                    {provider.specialty}
                  </Badge> */}
                  {/* This might be comma separated. Parse the string */}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {provider.specialty.split(',').map((spec, i) => (
                      <Badge key={i} variant="outline" className="px-2 py-1">
                        {spec.trim()}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 h-4 w-4 text-muted-foreground" />
                <div className="text-sm">
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">{provider.address}</p>
                  <p className="text-muted-foreground">{provider.city}, NC</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 text-muted-foreground" />
                <div className="text-sm">
                  <p className="font-medium">Phone</p>
                  {/* <p className="text-muted-foreground">{masjid.link}</p> */}
                  <Button
                    variant="link"
                    className="h-min text-muted-foreground hover:text-primary has-[>svg]:p-0"
                    asChild
                  >
                    <a
                      href={`tel:${provider.phoneNumber}`}
                      className="flex items-center gap-2"
                    >
                      {provider.phoneNumber}
                      <ExternalLink />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
