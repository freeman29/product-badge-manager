import { Alert } from './ui/alert';

type StatusBannerProps = {
  message: string | null;
};

export function StatusBanner({ message }: StatusBannerProps) {
  if (!message) {
    return null;
  }

  return <Alert>{message}</Alert>;
}
