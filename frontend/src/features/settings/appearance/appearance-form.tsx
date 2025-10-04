import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { ChevronDownIcon } from '@radix-ui/react-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { fonts } from '@/config/fonts'
import { showSubmittedData } from '@/lib/show-submitted-data'
import { cn } from '@/lib/utils'
import { useFont } from '@/context/font-provider'
import { useTheme } from '@/context/theme-provider'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const appearanceFormSchema = z.object({
  theme: z.enum(['light', 'dark', 'red', 'rose', 'orange', 'green', 'blue', 'yellow', 'violet']),
  font: z.enum(fonts),
})

type AppearanceFormValues = z.infer<typeof appearanceFormSchema>

export function AppearanceForm() {
  const { font, setFont } = useFont()
  const { theme, setTheme } = useTheme()

  // This can come from your database or API.
  const defaultValues: Partial<AppearanceFormValues> = {
    theme: theme as 'light' | 'dark' | 'red' | 'rose' | 'orange' | 'green' | 'blue' | 'yellow' | 'violet',
    font,
  }

  const form = useForm<AppearanceFormValues>({
    resolver: zodResolver(appearanceFormSchema),
    defaultValues,
  })

  function onSubmit(data: AppearanceFormValues) {
    if (data.font != font) setFont(data.font)
    if (data.theme != theme) setTheme(data.theme)

    showSubmittedData(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='font'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Font</FormLabel>
              <div className='relative w-max'>
                <FormControl>
                  <select
                    className={cn(
                      buttonVariants({ variant: 'outline' }),
                      'w-[200px] appearance-none font-normal capitalize',
                      'dark:bg-background dark:hover:bg-background'
                    )}
                    {...field}
                  >
                    {fonts.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <ChevronDownIcon className='absolute end-3 top-2.5 h-4 w-4 opacity-50' />
              </div>
              <FormDescription className='font-manrope'>
                Set the font you want to use in the dashboard.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='theme'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Theme</FormLabel>
              <FormDescription>
                Select the theme for the dashboard.
              </FormDescription>
              <FormMessage />
              <RadioGroup
                onValueChange={field.onChange}
                defaultValue={field.value}
                className='grid max-w-6xl grid-cols-3 gap-6 pt-2'
              >
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='light' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-[#ecedef] p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-2 w-[80px] rounded-lg bg-[#ecedef]' />
                          <div className='h-2 w-[100px] rounded-lg bg-[#ecedef]' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-[#ecedef]' />
                          <div className='h-2 w-[100px] rounded-lg bg-[#ecedef]' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Light</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='dark' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-slate-950 p-2'>
                        <div className='space-y-2 rounded-md bg-slate-800 p-2 shadow-xs'>
                          <div className='h-2 w-[80px] rounded-lg bg-slate-400' />
                          <div className='h-2 w-[100px] rounded-lg bg-slate-400' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-slate-400' />
                          <div className='h-2 w-[100px] rounded-lg bg-slate-400' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Dark</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='red' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-red-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-red-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-red-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-red-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-red-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-red-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Red</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='rose' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-rose-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-rose-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-rose-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-rose-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-rose-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-rose-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Rose</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='orange' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-orange-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-orange-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-orange-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-orange-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-orange-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-orange-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Orange</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='green' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-green-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-green-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-green-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-green-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-green-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-green-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Green</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='blue' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-blue-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-blue-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-blue-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-blue-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-blue-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-blue-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Blue</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='yellow' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-yellow-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-yellow-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-yellow-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-yellow-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-yellow-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-yellow-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Yellow</div>
                </FormItem>
                <FormItem className='space-y-2'>
                  <FormLabel className='[&:has([data-state=checked])>div]:border-primary cursor-pointer'>
                    <FormControl>
                      <RadioGroupItem value='violet' className='sr-only' />
                    </FormControl>
                    <div className='border-muted hover:border-accent items-center rounded-md border-2 p-1 transition-colors'>
                      <div className='space-y-2 rounded-sm bg-violet-50 p-2'>
                        <div className='space-y-2 rounded-md bg-white p-2 shadow-xs border-l-4 border-violet-500'>
                          <div className='h-2 w-[80px] rounded-lg bg-violet-200' />
                          <div className='h-2 w-[100px] rounded-lg bg-violet-100' />
                        </div>
                        <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs'>
                          <div className='h-4 w-4 rounded-full bg-violet-500' />
                          <div className='h-2 w-[100px] rounded-lg bg-violet-200' />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                  <div className='text-center text-sm font-medium'>Violet</div>
                </FormItem>
              </RadioGroup>
            </FormItem>
          )}
        />

        <Button type='submit'>Update preferences</Button>
      </form>
    </Form>
  )
}
