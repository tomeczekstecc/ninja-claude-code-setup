import { AvatarWithStatus } from "@/components/avatar-with-status"

export default function AvatarsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto space-y-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Avatar Component</h1>
          <p className="text-stone-600 dark:text-stone-400">
            Flexible avatar component with image support, fallback initials, size variants, and status indicators.
          </p>
        </div>

        {/* Size Variants */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Size Variants</h2>
          <div className="flex items-end gap-6 p-6 bg-stone-50 dark:bg-stone-900 rounded-lg">
            <div className="space-y-2">
              <AvatarWithStatus name="Small Avatar" size="sm" status="online" />
              <p className="text-xs text-center text-stone-600 dark:text-stone-400">Small</p>
            </div>
            <div className="space-y-2">
              <AvatarWithStatus name="Medium Avatar" size="md" status="online" />
              <p className="text-xs text-center text-stone-600 dark:text-stone-400">Medium</p>
            </div>
            <div className="space-y-2">
              <AvatarWithStatus name="Large Avatar" size="lg" status="online" />
              <p className="text-xs text-center text-stone-600 dark:text-stone-400">Large</p>
            </div>
            <div className="space-y-2">
              <AvatarWithStatus name="Extra Large" size="xl" status="online" />
              <p className="text-xs text-center text-stone-600 dark:text-stone-400">Extra Large</p>
            </div>
          </div>
        </section>

        {/* Status Indicators */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Status Indicators</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-stone-50 dark:bg-stone-900 rounded-lg">
            <div className="space-y-2 text-center">
              <AvatarWithStatus name="John Doe" size="lg" status="online" />
              <p className="text-sm font-medium">Online</p>
            </div>
            <div className="space-y-2 text-center">
              <AvatarWithStatus name="Jane Smith" size="lg" status="offline" />
              <p className="text-sm font-medium">Offline</p>
            </div>
            <div className="space-y-2 text-center">
              <AvatarWithStatus name="Bob Wilson" size="lg" status="busy" />
              <p className="text-sm font-medium">Busy</p>
            </div>
            <div className="space-y-2 text-center">
              <AvatarWithStatus name="Alice Brown" size="lg" status="away" />
              <p className="text-sm font-medium">Away</p>
            </div>
          </div>
        </section>

        {/* With Images */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">With Images</h2>
          <div className="flex items-center gap-6 p-6 bg-stone-50 dark:bg-stone-900 rounded-lg">
            <AvatarWithStatus
              name="Sarah Connor"
              size="lg"
              status="online"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
              alt="Sarah Connor"
            />
            <AvatarWithStatus
              name="John Connor"
              size="lg"
              status="busy"
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"
              alt="John Connor"
            />
            <AvatarWithStatus
              name="Kyle Reese"
              size="lg"
              status="away"
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
              alt="Kyle Reese"
            />
          </div>
        </section>

        {/* Fallback Initials */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Fallback Initials</h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            When no image is provided, avatars display user initials automatically.
          </p>
          <div className="flex items-center gap-6 p-6 bg-stone-50 dark:bg-stone-900 rounded-lg">
            <AvatarWithStatus name="Alexander Hamilton" size="lg" status="online" />
            <AvatarWithStatus name="Thomas Jefferson" size="lg" status="offline" />
            <AvatarWithStatus name="George Washington" size="lg" status="busy" />
            <AvatarWithStatus name="Benjamin Franklin" size="lg" status="away" />
          </div>
        </section>

        {/* Without Status */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Without Status Indicator</h2>
          <div className="flex items-center gap-6 p-6 bg-stone-50 dark:bg-stone-900 rounded-lg">
            <AvatarWithStatus name="User One" size="lg" showStatus={false} />
            <AvatarWithStatus name="User Two" size="lg" showStatus={false} />
            <AvatarWithStatus name="User Three" size="lg" showStatus={false} />
          </div>
        </section>

        {/* Usage Example */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Usage Example</h2>
          <div className="bg-stone-900 dark:bg-stone-950 p-6 rounded-lg overflow-x-auto">
            <pre className="text-sm text-stone-100">
              <code>{`import { AvatarWithStatus } from "@/components/avatar-with-status"

// Basic usage with initials
<AvatarWithStatus
  name="John Doe"
  size="md"
  status="online"
/>

// With image
<AvatarWithStatus
  name="Jane Smith"
  size="lg"
  status="busy"
  src="/path/to/image.jpg"
  alt="Jane Smith"
/>

// Without status indicator
<AvatarWithStatus
  name="Bob Wilson"
  size="xl"
  showStatus={false}
/>`}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  )
}
