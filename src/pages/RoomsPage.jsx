import Room3DViewer from "../components/Room3DViewer";

export default function RoomsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Interactive 3D Room & Bed Explorer
        </h1>
        <p className="text-sm text-slate-500">
          Switch camera angles, inspect upper/lower bunks, and click any available emerald bed to reserve it.
        </p>
      </div>
      <Room3DViewer />
    </div>
  );
}
