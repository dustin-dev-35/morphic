'use client'

import { Link2, Palette } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'

import { ExternalLinkItems } from './external-link-items'
import { ThemeMenuItems } from './theme-menu-items'

export function SettingsModal({
  open,
  onOpenChange
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Palette className="mr-2 h-4 w-4" />
              <span>Theme</span>
            </div>
            <ThemeMenuItems />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link2 className="mr-2 h-4 w-4" />
              <span>Links</span>
            </div>
            <div className="flex flex-col items-end">
              <ExternalLinkItems />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
