const SkillBadge = ({ name, category, icon }) => {
  return (
    <div className="glass rounded-xl px-4 py-2 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-all group cursor-default">
      <div className="flex items-center gap-2">
        {icon && (
          <span className="text-xl group-hover:scale-110 transition-transform">
            {icon}
          </span>
        )}
        <span className="text-sm font-medium text-primary-800 dark:text-slate-200">
          {name}
        </span>
      </div>
    </div>
  );
};

export default SkillBadge;
