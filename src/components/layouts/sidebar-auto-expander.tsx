import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { useSidebar } from '@/components/ui/sidebar';

type SideNavigationSubItem = {
  name: string;
  to: string;
};

type SideNavigationItem = {
  name: string;
  to?: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  subItems?: SideNavigationSubItem[];
  hidden?: boolean;
};

type SidebarAutoExpanderProps = {
  navigation: SideNavigationItem[];
  location: ReturnType<typeof useLocation>;
};

/**
 * Componente que gerencia a expansão automática do sidebar.
 * Expande o menu quando algum item com subitens está ativo,
 * caso contrário mantém o menu fechado.
 */
export function SidebarAutoExpander({
  navigation,
  location,
}: SidebarAutoExpanderProps) {
  const { setOpen } = useSidebar();

  const isSubItemActive = (subItems: SideNavigationSubItem[]) => {
    return subItems.some((sub) => location.pathname === sub.to);
  };

  useEffect(() => {
    // Verifica se algum item com subitens está ativo
    const hasActiveSubItem = navigation.some(
      (item) => item.subItems && isSubItemActive(item.subItems)
    );

    // Se houver um item com subitens ativo, expande o menu
    if (hasActiveSubItem) {
      setOpen(true);
    } else {
      // Caso contrário, mantém fechado
      setOpen(false);
    }
  }, [location.pathname, navigation, setOpen]);

  return null;
}

