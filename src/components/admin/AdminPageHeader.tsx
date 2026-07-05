type AdminPageHeaderProps = {
  emoji: string;
  title: string;
  description: string;
};

export default function AdminPageHeader({ emoji, title, description }: AdminPageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-2xl">{emoji}</span>
        <h2 className="notion-heading mb-0 text-3xl">{title}</h2>
      </div>
      <p className="text-[#6e6e6e]">{description}</p>
    </div>
  );
}
