import React, { useState } from 'react';

export function Tabs({ defaultValue, className = '', children, ...props }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  const childrenArray = React.Children.toArray(children);
  const tabsList = childrenArray.find(child => child.type === TabsList);
  const tabsContent = childrenArray.filter(child => child.type === TabsContent);

  return (
    <div className={className} {...props}>
      {React.cloneElement(tabsList, { activeTab, setActiveTab })}
      {tabsContent.map(content =>
        React.cloneElement(content, { activeTab, setActiveTab, key: content.props.value })
      )}
    </div>
  );
}

export function TabsList({ className = '', children, activeTab, setActiveTab, ...props }) {
  return (
    <div className={`flex gap-2 border-b border-slate-700 ${className}`} {...props}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
}

export function TabsTrigger({ value, className = '', children, activeTab, setActiveTab, ...props }) {
  const isActive = activeTab === value;
  return (
    <button
      className={`px-4 py-2 font-medium transition-colors border-b-2 ${
        isActive
          ? 'border-yellow-400 text-yellow-400'
          : 'border-transparent text-slate-400 hover:text-slate-300'
      } ${className}`}
      onClick={() => setActiveTab(value)}
      {...props}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, className = '', children, activeTab, ...props }) {
  if (activeTab !== value) return null;
  return (
    <div className={`mt-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

