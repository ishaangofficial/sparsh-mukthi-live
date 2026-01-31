/**
 * Command Palette Component
 * Reflect-inspired command palette for quick actions
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command';
import type { CommandPaletteProps } from '@/types/ui';
import { 
  Search, 
  Home, 
  Mail, 
  FileText, 
  Settings, 
  Download,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const defaultItems: CommandPaletteProps['items'] = [
  {
    id: 'home',
    label: 'Go to Home',
    description: 'Navigate to homepage',
    icon: <Home className="w-4 h-4" />,
    shortcut: '⌘H',
    action: () => {},
    group: 'Navigation',
  },
  {
    id: 'contact',
    label: 'Contact Us',
    description: 'Send us a message',
    icon: <Mail className="w-4 h-4" />,
    shortcut: '⌘C',
    action: () => {},
    group: 'Navigation',
  },
  {
    id: 'privacy',
    label: 'Privacy Policy',
    description: 'View privacy policy',
    icon: <FileText className="w-4 h-4" />,
    action: () => {},
    group: 'Legal',
  },
  {
    id: 'terms',
    label: 'Terms & Conditions',
    description: 'View terms and conditions',
    icon: <FileText className="w-4 h-4" />,
    action: () => {},
    group: 'Legal',
  },
  {
    id: 'download',
    label: 'Download App',
    description: 'Get Sparsh Mukthi',
    icon: <Download className="w-4 h-4" />,
    shortcut: '⌘D',
    action: () => {},
    group: 'Actions',
  },
  {
    id: 'ai-assistant',
    label: 'AI Assistant',
    description: 'Open AI assistant (coming soon)',
    icon: <Sparkles className="w-4 h-4" />,
    shortcut: '⌘K',
    action: () => {},
    group: 'AI',
  },
];

export function CommandPalette({ 
  open, 
  onOpenChange, 
  items = defaultItems 
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  // Wire up navigation actions
  useEffect(() => {
    const navigationMap: Record<string, string> = {
      home: '/',
      contact: '/contact',
      privacy: '/privacy',
      terms: '/terms',
      download: '/#download',
    };

    items.forEach(item => {
      if (navigationMap[item.id]) {
        item.action = () => {
          navigate(navigationMap[item.id]);
          onOpenChange(false);
        };
      }
    });
  }, [navigate, onOpenChange, items]);

  // Keyboard shortcut: Cmd/Ctrl + K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  // Group items by group
  const groupedItems = items.reduce((acc, item) => {
    const group = item.group || 'Other';
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput 
        placeholder="Type a command or search..." 
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {Object.entries(groupedItems).map(([group, groupItems]) => (
          <CommandGroup key={group} heading={group}>
            {groupItems.map((item) => (
              <CommandItem
                key={item.id}
                onSelect={() => {
                  item.action();
                  setSearch('');
                }}
                className="flex items-center gap-3"
              >
                {item.icon && <span className="text-muted-foreground">{item.icon}</span>}
                <div className="flex-1">
                  <div className="font-medium">{item.label}</div>
                  {item.description && (
                    <div className="text-xs text-muted-foreground">{item.description}</div>
                  )}
                </div>
                {item.shortcut && (
                  <CommandShortcut>{item.shortcut}</CommandShortcut>
                )}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}

