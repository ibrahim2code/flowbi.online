
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { PropertyList } from '@/components/dashboard/PropertyList'
import { AddPropertyForm } from '@/components/dashboard/AddPropertyForm'
import { logout } from '@/app/auth/actions'
import { Button } from '@/components/ui/Button'
import { DashboardNav } from '@/components/dashboard/DashboardNav'


export default async function DashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return redirect('/login')
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <DashboardNav />

            <main className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold leading-tight text-gray-900">
                            My Properties
                        </h1>
                        <AddPropertyForm />
                    </div>

                    <PropertyList />
                </div>
            </main>
        </div>
    )
}
