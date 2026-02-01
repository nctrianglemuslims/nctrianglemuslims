import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '../../components/ui/drawer'
import { Button } from '../../components/ui/button'
import { useIsMobile } from '../../hooks/use-mobile'

interface ResponsiveDialogProps {
  title: string
  open: boolean
  setOpen: (open: boolean) => void
  children: React.ReactNode
}

export function ResponsiveDialog({
  title,
  open,
  setOpen,
  children,
}: ResponsiveDialogProps) {
  const isMobile = useIsMobile()

  return (
    <>
      {!isMobile && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="pr-8 text-xl text-foreground">
                {title}
              </DialogTitle>
            </DialogHeader>
            {children}
          </DialogContent>
        </Dialog>
      )}

      {isMobile && (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent className="bg-background px-4">
            <div className="my-4 max-h-[85vh] overflow-y-auto">
              <DrawerHeader className="text-left">
                <DrawerTitle className="pr-8 text-xl text-foreground">
                  {title}
                </DrawerTitle>
              </DrawerHeader>
              <div className="px-4">{children}</div>
              <DrawerFooter className="pt-2">
                <DrawerClose asChild>
                  <Button variant="outline" className="w-full">
                    Close
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </>
  )
}
