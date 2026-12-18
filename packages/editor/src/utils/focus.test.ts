import { beforeEach, describe, expect, vi } from 'vitest';
import { focusBracketContent } from './focus';

describe('focusBracketContent', () => {
  let inputElement: HTMLInputElement;

  beforeEach(() => {
    inputElement = {
      focus: vi.fn(),
      setSelectionRange: vi.fn()
    } as unknown as HTMLInputElement;
  });

  test('focus and select text inside parentheses in input', () => {
    const value = 'Some text (selected text) more text';
    expect(focusBracketContent(value, inputElement)).toBe(true);

    const textToSelect = 'selected text';
    const startIndex = value.indexOf(textToSelect);
    const endIndex = startIndex + textToSelect.length;

    expect(inputElement.focus).toHaveBeenCalled();
    expect(inputElement.setSelectionRange).toHaveBeenCalledWith(startIndex, endIndex);
  });

  test('not call focus or setSelectionRange if value does not contain parentheses', () => {
    const value = 'No parentheses here';
    expect(focusBracketContent(value, inputElement)).toBe(false);

    expect(inputElement.focus).not.toHaveBeenCalled();
    expect(inputElement.setSelectionRange).not.toHaveBeenCalled();
  });

  test('not attempt to focus or select text if inputElement is null', () => {
    const value = 'Some text (selected text) more text';
    expect(focusBracketContent(value, null)).toBe(false);

    expect(inputElement.focus).not.toHaveBeenCalled();
    expect(inputElement.setSelectionRange).not.toHaveBeenCalled();
  });
});
