type FullPageLoaderProps = {
  message?: string;
};

export const FullPageLoader = ({
  message = 'Loading...',
}: FullPageLoaderProps) => (
  <div className="bg-base-100 fixed inset-0 z-50 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <span className="loading loading-spinner loading-xl text-primary" />
      <p className="text-base-content/60 text-sm">{message}</p>
    </div>
  </div>
);
