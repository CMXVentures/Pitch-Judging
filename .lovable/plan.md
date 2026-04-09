

## Plan: Make Team Grid fit on screen and in print

The issue is that 34 theme columns + name column creates a wide table that requires horizontal scrolling and overflows the print page. Two changes are needed:

### 1. Shrink the on-screen table to fit without scrolling
- Remove `min-w-[44px]` from theme column headers and `min-w-[140px]` from the Name column
- Reduce cell padding from `p-3`/`p-2`/`p-1` to tighter values
- Shrink rank circles from `w-7 h-7` to `w-5 h-5` with smaller text
- Shrink avatar circles similarly
- Use smaller font sizes throughout (`text-[10px]` for ranks, `text-xs` for names)
- Remove `overflow-x-auto` and let the table use `table-fixed` layout so columns compress equally

### 2. Print-specific CSS for single-page fit
- Add a `.team-grid-table` class and target it in `@media print` rules in `index.css`
- Scale down font sizes further for print (7-8pt)
- Reduce all padding to minimum
- Ensure no overflow / no scrollbar in print
- Keep landscape orientation (already set)

### Files to edit
- **`src/pages/TeamGrid.tsx`** — reduce sizing of all elements, add `team-grid-table` class
- **`src/index.css`** — add print rules for `.team-grid-table` to compress it onto one page

