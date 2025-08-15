import CanvasEditor from "@/components/CanvasEditor";
import TextPropertiesPanel from "@/components/Toolbar/TextPropertiesPanel";

export default function Home() {
  return (
    <main className="h-[calc(100vh-57px)] w-screen bg-[#f0f1f5]">
      <div className="py-8 px-4 relative flex justify-center items-center h-full w-full">
        <div className="border border-white h-[600px] w-[800px] bg-white rounded-lg">
          <div className="absolute top-5 w-[798px]">
            <TextPropertiesPanel />
          </div>
          <CanvasEditor />
        </div>
      </div>
    </main>
  );
}
