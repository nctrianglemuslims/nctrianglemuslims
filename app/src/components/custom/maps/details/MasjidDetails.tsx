import { FaMapMarkerAlt, FaClock, FaLink } from 'react-icons/fa'
import { Card, CardContent } from '../../../../components/ui/card'
import { Masjid } from '../../../../stores/masaajidStore'
import { Badge } from '../../../../components/ui/badge'
import { Button } from '../../../../components/ui/button'
import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

interface MasjidDetailsProps {
  masjid: Masjid
}

export function MasjidDetails({ masjid }: MasjidDetailsProps) {
  return (
    <div className="space-y-4 py-2">
      <Card>
        <CardContent>
          <div className="flex flex-col space-y-4">
            <div className="grid gap-3">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <div className="text-sm">
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">{masjid.address}</p>
                  <p className="text-muted-foreground">{masjid.city}, NC</p>
                </div>
              </div>

              {masjid.prayerTimes && (
                <div className="flex items-start gap-3">
                  <FaClock className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                  <div className="text-sm">
                    <p className="font-medium">Jumuah Times</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {masjid.prayerTimes.map((time, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="max-w-[200px] px-3 py-1"
                          title={time}
                        >
                          <span className="truncate font-medium">{time}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <FaLink className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <div className="text-sm">
                  <p className="font-medium">Website</p>
                  <Button
                    variant="link"
                    className="h-min text-muted-foreground hover:text-primary has-[>svg]:p-0"
                    asChild
                  >
                    <Link
                      to={masjid.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      {masjid.link}
                      <ExternalLink />
                    </Link>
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
