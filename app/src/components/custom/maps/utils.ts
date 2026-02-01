/**
 * Convert an array of objects to CSV.
 * - Arrays/tuples (e.g. coordinates, prayerTimes) are JSON-stringified.
 * - Strings/numbers are safely escaped with double-quotes.
 */
export function convertListToCSV<T extends Record<string, unknown>>(
  list: T[],
): string {
  if (list.length === 0) return ''

  // Grab the headers from the first item
  const headers = Object.keys(list[0])

  // Build the CSV rows
  const rows = list.map((item) =>
    headers
      .map((header) => {
        const val = item[header]

        // JSON.stringify arrays/tuples
        if (Array.isArray(val)) {
          const json = JSON.stringify(val)
          // Escape any double-quotes inside
          return `"${json.replace(/"/g, '""')}"`
        }

        // Otherwise cast to string and escape quotes
        const str = String(val ?? '')
        return `"${str.replace(/"/g, '""')}"`
      })
      .join(','),
  )

  // Combine header row + data rows
  return [headers.join(','), ...rows].join('\n')
}

export function downloadCSV(filename: string, csv: string) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
