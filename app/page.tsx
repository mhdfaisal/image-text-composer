import ImageUploader from "@/components/ImageUploader";

export default function Home() {
  return (
    <main className="h-[calc(100vh-57px)] w-screen bg-[#f0f1f5]">
      <div className="py-8 px-4 flex justify-center items-center h-full w-full">
        <div className="border border-white h-[600px] w-[800px] bg-white rounded-lg">
          <ImageUploader />
        </div>
      </div>
    </main>
  );
}
