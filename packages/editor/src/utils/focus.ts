export const focusBracketContent = (value: string, inputElement: HTMLInputElement | null) => {
  const textToSelect = value.match(/\(([^)]+)\)/)?.at(1);
  if (!inputElement || !textToSelect) {
    return false;
  }

  const startIndex = value.indexOf(textToSelect);
  const endIndex = startIndex + textToSelect.length;
  inputElement.focus();
  inputElement.setSelectionRange(startIndex, endIndex);
  return true;
};
