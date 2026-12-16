/**
 * Keeps Select / Autocomplete menus to about 4 visible options;
 * remaining options scroll inside the list.
 */
export const SELECT_OPTION_HEIGHT = 48;
export const SELECT_VISIBLE_OPTIONS = 4;
export const SELECT_MENU_MAX_HEIGHT =
  SELECT_OPTION_HEIGHT * SELECT_VISIBLE_OPTIONS;

/** MenuProps for MUI Select / TextField select */
export function getSelectMenuProps(overrides = {}) {
  const { PaperProps, slotProps, ...rest } = overrides;
  return {
    ...rest,
    // Inline style beats Menu's default maxHeight: calc(100% - 96px)
    PaperProps: {
      ...PaperProps,
      style: {
        maxHeight: SELECT_MENU_MAX_HEIGHT,
        ...PaperProps?.style,
      },
    },
    slotProps: {
      ...slotProps,
      paper: {
        ...slotProps?.paper,
        style: {
          maxHeight: SELECT_MENU_MAX_HEIGHT,
          ...slotProps?.paper?.style,
        },
      },
    },
  };
}

/** slotProps.select for TextField with select */
export function getSelectSlotProps(extra = {}) {
  return {
    ...extra,
    MenuProps: getSelectMenuProps(extra.MenuProps),
  };
}

/** Listbox props for MUI Autocomplete */
export function getAutocompleteListboxProps(overrides = {}) {
  return {
    ...overrides,
    style: {
      maxHeight: SELECT_MENU_MAX_HEIGHT,
      overflowY: "auto",
      ...overrides.style,
    },
  };
}

/** slotProps for Autocomplete covering listbox + paper */
export function getAutocompleteSlotProps(extra = {}) {
  return {
    ...extra,
    listbox: getAutocompleteListboxProps(extra.listbox),
    paper: {
      ...extra.paper,
      style: {
        maxHeight: SELECT_MENU_MAX_HEIGHT,
        ...extra.paper?.style,
      },
    },
  };
}
