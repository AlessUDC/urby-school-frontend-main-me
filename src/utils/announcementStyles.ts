export const priorityFilterBtnClass = (isSelected: boolean) =>
  isSelected
    ? 'bg-brand-blue text-white border border-brand-blue dark:bg-gray-600 dark:border-gray-500 dark:text-white'
    : 'bg-surface text-brand-gray-light border border-brand-gray-border hover:bg-brand-gray-bg dark:bg-gray-700/60 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-600';

export const priorityBadgeClass = (priority: string) => {
  if (priority === 'Alta') {
    return 'bg-red-500/10 text-red-500 border border-red-500/20 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30';
  }
  if (priority === 'Media') {
    return 'bg-amber-500/10 text-amber-500 border border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30';
  }
  return 'bg-blue-500/10 text-blue-500 border border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/30';
};
