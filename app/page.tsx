import dynamic from 'next/dynamic'

const StorageCalculator = dynamic(() => import('@/components/storage-calculator'), { ssr: false })

export default function Home() {
  return (
    <main>
      <StorageCalculator />
    </main>
  )
}
