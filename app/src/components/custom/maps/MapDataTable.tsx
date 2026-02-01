import { AgGridReact } from 'ag-grid-react'
import {
  ColDef,
  RowClickedEvent,
  ModuleRegistry,
  CellStyleModule,
  ClientSideRowModelModule,
  ValidationModule,
  RowSelectionModule,
  RowSelectionOptions,
} from 'ag-grid-community'
import { themeQuartz } from 'ag-grid-community'
import { useCallback, useMemo, useRef } from 'react'

// Create a custom theme that uses CSS variables defined in index.css (params defined in node_modules/ag-grid-community/dist/types/src/theming/core/core-css.d.ts)
export const myTheme = themeQuartz
  .withParams(
    {
      // Base colors
      backgroundColor: 'var(--background)',
      foregroundColor: 'var(--foreground)',
      borderColor: 'var(--border)',
      accentColor: 'var(--primary)',
      textColor: 'var(--foreground)',
      subtleTextColor: 'var(--muted-foreground)',

      // Headers
      headerBackgroundColor: 'var(--card)',
      headerTextColor: 'var(--card-foreground)',
      headerColumnBorder: '1px solid var(--border)',
      headerRowBorder: '1px solid var(--border)',
      // headerCellHoverBackgroundColor: 'var(--accent)',

      // Grid cells and rows
      cellTextColor: 'var(--foreground)',
      rowBorder: '1px solid var(--border)',
      rowHoverColor: 'var(--accent)',

      // Selection and focus
      selectedRowBackgroundColor: 'var(--primary-selected)',
      rangeSelectionBorderColor: 'var(--primary-selected)',
      rangeSelectionBackgroundColor: 'var(--primary-selected)',
      focusShadow: '0 0 0 2px var(--ring)',

      // Icons and buttons
      iconColor: 'var(--foreground)',
      iconButtonColor: 'var(--muted-foreground)',
      iconButtonHoverColor: 'var(--primary)',
      iconButtonActiveColor: 'var(--primary-selected)',
      iconButtonBackgroundColor: 'transparent',
      iconButtonHoverBackgroundColor: 'var(--accent)',
      iconButtonActiveBackgroundColor: 'var(--primary-selected)',

      // Menus and popups
      menuBackgroundColor: 'var(--card)',
      menuTextColor: 'var(--card-foreground)',
      menuBorder: '1px solid var(--border)',
      menuSeparatorColor: 'var(--border)',
      menuShadow:
        '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',

      // Panels and toolbars
      chromeBackgroundColor: 'var(--card)',
      sideBarBackgroundColor: 'var(--card)',
      sidePanelBorder: '1px solid var(--border)',
      toolPanelSeparatorBorder: '1px solid var(--border)',

      // Other
      invalidColor: 'var(--destructive)',
      fontFamily: 'inherit',
      borderRadius: 'var(--radius)',
      wrapperBorderRadius: 'var(--radius)',

      browserColorScheme: 'light',
    },
    'light',
  )
  .withParams(
    {
      // Base colors
      backgroundColor: 'var(--background)',
      foregroundColor: 'var(--foreground)',
      borderColor: 'var(--border)',
      accentColor: 'var(--primary)',
      textColor: 'var(--foreground)',
      subtleTextColor: 'var(--muted-foreground)',

      // Headers
      headerBackgroundColor: 'var(--card)',
      headerTextColor: 'var(--card-foreground)',
      headerColumnBorder: '1px solid var(--border)',
      headerRowBorder: '1px solid var(--border)',
      // headerCellHoverBackgroundColor: 'var(--accent)',

      // Grid cells and rows
      cellTextColor: 'var(--foreground)',
      rowBorder: '1px solid var(--border)',
      rowHoverColor: 'var(--accent)',

      // Selection and focus
      selectedRowBackgroundColor: 'var(--primary-selected)',
      rangeSelectionBorderColor: 'var(--primary-selected)',
      rangeSelectionBackgroundColor: 'var(--primary-selected)',
      focusShadow: '0 0 0 2px var(--ring)',

      // Icons and buttons
      iconColor: 'var(--foreground)',
      iconButtonColor: 'var(--muted-foreground)',
      iconButtonHoverColor: 'var(--primary)',
      iconButtonActiveColor: 'var(--primary)',
      iconButtonBackgroundColor: 'transparent',
      iconButtonHoverBackgroundColor: 'var(--accent)',
      iconButtonActiveBackgroundColor: 'var(--primary-selected)',

      // Menus and popups
      menuBackgroundColor: 'var(--card)',
      menuTextColor: 'var(--card-foreground)',
      menuBorder: '1px solid var(--border)',
      menuSeparatorColor: 'var(--border)',
      menuShadow:
        '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',

      // Panels and toolbars
      chromeBackgroundColor: 'var(--card)',
      sideBarBackgroundColor: 'var(--card)',
      sidePanelBorder: '1px solid var(--border)',
      toolPanelSeparatorBorder: '1px solid var(--border)',

      // Other
      invalidColor: 'var(--destructive)',
      fontFamily: 'inherit',
      borderRadius: 'var(--radius)',
      wrapperBorderRadius: 'var(--radius)',

      browserColorScheme: 'dark',
    },
    'dark',
  )

// Register community modules
ModuleRegistry.registerModules([
  CellStyleModule,
  ClientSideRowModelModule,
  ValidationModule,
  RowSelectionModule,
])

export interface MapDataTableProps<T> {
  rowData: T[]
  columnDefs: ColDef<T>[]
  onRowClicked?: (row: T) => void
  style?: React.CSSProperties
}

export function MapDataTable<T extends object>({
  rowData,
  columnDefs,
  onRowClicked,
  style = { width: '100%', height: '400px' },
}: MapDataTableProps<T>) {
  const gridRef = useRef<AgGridReact>(null)

  const handleRowClicked = useCallback(
    (event: RowClickedEvent) => {
      const selectedRows = event.api.getSelectedRows() as T[]
      if (onRowClicked && selectedRows.length > 0) {
        onRowClicked(selectedRows[0])
      }
    },
    [onRowClicked],
  )

  const rowSelection = useMemo<RowSelectionOptions>(() => {
    return {
      mode: 'singleRow',
      enableClickSelection: true,
      checkboxes: false,
    }
  }, [])

  return (
    <div style={style}>
      <AgGridReact<T>
        ref={gridRef}
        theme={myTheme}
        rowData={rowData}
        columnDefs={columnDefs}
        rowSelection={rowSelection}
        domLayout="normal"
        suppressCellFocus
        suppressMovableColumns
        onRowClicked={handleRowClicked}
      />
    </div>
  )
}

export default MapDataTable
