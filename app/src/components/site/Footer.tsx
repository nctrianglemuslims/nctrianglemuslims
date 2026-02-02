import { Link } from 'react-router-dom'
import { Moon, Sun, ExternalLink } from 'lucide-react'
import { useThemeContext } from '../../theme/ThemeProvider'
import { Switch } from '../../components/ui/switch'
import {ROUTES} from '../../constants/routes.ts';

export default function Footer() {
  const { isDarkMode, toggleDarkMode } = useThemeContext()

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Site Info */}
          <div>
            <Link to="/" className="mb-4 flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="NC Triangle Muslims Logo"
                className="h-10 w-auto"
              />
              <span className="text-lg font-semibold">NC Triangle Muslims</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A community resource serving Muslims in the Raleigh, Durham, and
              Chapel Hill areas.
            </p>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            {/* <div className="space-y-3"> */}
            <div
              // if there is enough space, this should be a grid of 2 columns. Otherwise, it should be a single column
              className="grid grid-cols-1 gap-4 lg:grid-cols-2"
            >
              <div>
                <h4 className="mb-2 text-sm font-medium">Events</h4>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link
                      to="/events"
                      className="block truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Events Calendar
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={ROUTES.ADD_EVENT}
                      target="_blank"
                      className="block truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Add Event
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-medium">Local</h4>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link
                      to="/masaajid"
                      className="block truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Masaajid
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/halal-grocery"
                      className="block truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Halal Grocery
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/healthcare-providers"
                      className="block truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Healthcare Providers
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-medium">Connect</h4>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link
                      to="/contact"
                      className="block truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="https://chat.whatsapp.com/BpcWjQJQzMNGKwHTfJDEdw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Join us on WhatsApp
                      <ExternalLink className="h-3 w-3 flex-shrink-0" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* External Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.nc-mba.org/attorney-referrals"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="truncate">NC Muslim Bar Association</span>
                  <ExternalLink className="h-3 w-3 flex-shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://halaleatsnc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="truncate">Halal Eats NC</span>
                  <ExternalLink className="h-3 w-3 flex-shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NC Triangle Muslims. All rights
            reserved.
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center gap-2">
            <Sun
              className={`h-4 w-4 transition-opacity ${isDarkMode ? 'opacity-50' : 'opacity-100'}`}
            />
            <Switch
              checked={isDarkMode}
              onCheckedChange={toggleDarkMode}
              aria-label="Toggle dark mode"
            />
            <Moon
              className={`h-4 w-4 transition-opacity ${isDarkMode ? 'opacity-100' : 'opacity-50'}`}
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
