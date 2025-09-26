import CustomCursor from '../CustomCursor';

export default function CustomCursorExample() {
  return (
    <div className="h-screen bg-background relative">
      <CustomCursor />
      <div className="flex items-center justify-center h-full">
        <p className="text-foreground">Move your mouse to see the custom cursor effect</p>
      </div>
    </div>
  );
}