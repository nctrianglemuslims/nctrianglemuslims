import { FaMapMarkerAlt } from 'react-icons/fa'
import { Card, CardContent } from '../../../../components/ui/card'
import { GroceryStore } from '../../../../stores/groceryStore'

interface GroceryStoreDetailsProps {
  store: GroceryStore
}

export function GroceryStoreDetails({ store }: GroceryStoreDetailsProps) {
  return (
    <div className="space-y-4 py-2">
      <Card>
        <CardContent>
          <div className="flex flex-col space-y-4">
            <div className="grid gap-3">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 h-4 w-4 text-muted-foreground" />
                <div className="text-sm">
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">{store.address}</p>
                  <p className="text-muted-foreground">{store.city}, NC</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
