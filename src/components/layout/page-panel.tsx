type PagePanelProps = {
  children: React.ReactNode;
};

export default function PagePanel({ children }: PagePanelProps) {
  return (
    <main className="grow md:px-4 md:pt-15.75 md:pb-22.25">
      <div className="flow-root px-4 pt-6 pb-7.25 md:mx-auto md:max-w-182.5 md:rounded-card md:bg-white md:px-7.5 md:pt-8.25 md:pb-0 md:shadow-card">
        {children}
      </div>
    </main>
  );
}
