import * as React from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'

import { cn } from '../../lib/utils'
import { Button } from '../../components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '../../components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../components/ui/popover'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../../components/ui/drawer'
import { useIsMobile } from '../../hooks/use-mobile'

export type ComboboxOption = {
  value: string
  label: string
}

// Extract CommandListContent completely outside the Combobox component
const CommandListContent = React.memo(
  ({
    options,
    searchPlaceholder,
    emptyMessage,
    handleSelect,
    isSelected,
  }: {
    options: ComboboxOption[]
    searchPlaceholder: string
    emptyMessage: string
    handleSelect: (value: string) => void
    isSelected: (value: string) => boolean
  }) => (
    <Command>
      <CommandInput placeholder={searchPlaceholder} className="h-9" />
      <CommandList>
        <CommandEmpty>{emptyMessage}</CommandEmpty>
        <CommandGroup>
          {options.map((option) => (
            <CommandItem
              key={option.value}
              value={option.value}
              onSelect={handleSelect}
            >
              <div className="flex items-center">
                <Check
                  className={cn(
                    'mr-2 h-4 w-4',
                    isSelected(option.value) ? 'opacity-100' : 'opacity-0',
                  )}
                />
                {option.label}
              </div>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  ),
)

CommandListContent.displayName = 'CommandListContent'

type ComboboxProps = {
  options: ComboboxOption[]
  value: string | string[]
  onChange: (value: string | string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  multiple?: boolean
  className?: string
  popoverClassName?: string
  drawerClassName?: string
  disabled?: boolean
  responsive?: boolean
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  emptyMessage = 'No results found.',
  multiple = false,
  className,
  popoverClassName,
  drawerClassName,
  disabled = false,
  responsive = false,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const isMobile = useIsMobile()
  const shouldUseDrawer = responsive && isMobile

  // Handle single select mode
  const handleSelect = React.useCallback(
    (optionValue: string) => {
      if (multiple) {
        // For multi-select, toggle the value in the array
        const valueArray = Array.isArray(value) ? value : []
        if (valueArray.includes(optionValue)) {
          onChange(valueArray.filter((v) => v !== optionValue))
        } else {
          onChange([...valueArray, optionValue])
        }
      } else {
        // For single select, toggle between the value and empty string
        onChange(value === optionValue ? '' : optionValue)
        setOpen(false)
      }
    },
    [multiple, onChange, value],
  )

  // Determine what to display in the button
  const displayValue = React.useMemo(() => {
    if (!value || (Array.isArray(value) && value.length === 0)) {
      return placeholder
    }

    // For single select only
    const singleValue = Array.isArray(value) ? value[0] : value
    return (
      options.find((option) => option.value === singleValue)?.label ||
      placeholder
    )
  }, [value, options, placeholder])

  // Check if a value is selected
  const isSelected = React.useCallback(
    (optionValue: string) => {
      if (multiple) {
        return Array.isArray(value) && value.includes(optionValue)
      }
      return value === optionValue
    },
    [multiple, value],
  )

  // Trigger button content
  const triggerContent = (
    <Button
      variant="outline"
      role="combobox"
      aria-expanded={open}
      className={cn('justify-between', className)}
      disabled={disabled}
    >
      {multiple && Array.isArray(value) && value.length > 0 ? (
        <span>{value.length} selected</span>
      ) : (
        <span className="truncate">{displayValue}</span>
      )}
      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
    </Button>
  )

  // Use drawer on mobile if responsive is true
  if (shouldUseDrawer) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>{triggerContent}</DrawerTrigger>
        <DrawerContent className={cn('bg-background px-4', drawerClassName)}>
          <div className="my-4 max-h-[85vh] overflow-y-auto">
            <DrawerHeader className="text-left">
              <DrawerTitle className="pr-8 text-foreground">
                {placeholder}
              </DrawerTitle>
            </DrawerHeader>
            <div className="px-4">
            <CommandListContent
              options={options}
              searchPlaceholder={searchPlaceholder}
              emptyMessage={emptyMessage}
              handleSelect={handleSelect}
              isSelected={isSelected}
            />
            </div>
            <DrawerFooter className="pt-2">
              <DrawerClose asChild>
                <Button variant="outline" className="w-full">
                  Done
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    )
  }

  // Use popover on desktop or if responsive is false
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{triggerContent}</PopoverTrigger>
      <PopoverContent className={cn('p-0', popoverClassName)}>
        <CommandListContent
          options={options}
          searchPlaceholder={searchPlaceholder}
          emptyMessage={emptyMessage}
          handleSelect={handleSelect}
          isSelected={isSelected}
        />
      </PopoverContent>
    </Popover>
  )
}
