import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToastProvider } from '@/components/ui/Toast';

const EMAIL = 'nguyenngocthach2301@gmail.com';
const ui = () =>
  render(
    <ToastProvider>
      <CopyButton text={EMAIL} label="Copy email" labelCopied="Email copied" labelFailed="Couldn't copy. Email:" />
    </ToastProvider>,
  );

afterEach(() => vi.restoreAllMocks());

test('shows a success toast when the clipboard write succeeds', async () => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
  ui();
  await user.click(screen.getByRole('button', { name: 'Copy email' }));
  expect(await screen.findByRole('status')).toHaveTextContent('Email copied');
});

test('shows the email in an error toast when the clipboard write fails', async () => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
  ui();
  await user.click(screen.getByRole('button', { name: 'Copy email' }));
  const toast = await screen.findByRole('status');
  expect(toast).toHaveTextContent("Couldn't copy. Email:");
  expect(toast).toHaveTextContent(EMAIL);
});

test('renders its children as the clickable text and copies on click', async () => {
  const user = userEvent.setup();
  const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
  render(
    <ToastProvider>
      <CopyButton text={EMAIL} label={`Copy email ${EMAIL}`} labelCopied="Email copied" labelFailed="Couldn't copy. Email:">{EMAIL}</CopyButton>
    </ToastProvider>,
  );
  const btn = screen.getByRole('button', { name: `Copy email ${EMAIL}` });
  expect(btn).toHaveTextContent(EMAIL);
  await user.click(btn);
  expect(write).toHaveBeenCalledWith(EMAIL);
  expect(await screen.findByRole('status')).toHaveTextContent('Email copied');
});
