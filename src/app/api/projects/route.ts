import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const dataFile = path.join(dataDir, 'projects.json');
const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-fallback-key-for-local-dev-only');

// Authenticate Admin function
async function checkAuth() {
  const token = cookies().get('admin_session')?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, SECRET_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

// Ensure database & uploads dir exist safely
function initDB() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
  }
}

// GET is public (Read Only)
export async function GET() {
  initDB();
  const data = fs.readFileSync(dataFile, 'utf8');
  return NextResponse.json(JSON.parse(data));
}

// POST requires Admin Authorization
export async function POST(req: Request) {
  try {
    const isAuth = await checkAuth();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized Access - Missing or Invalid Token' }, { status: 401 });
    }

    initDB();
    const contentType = req.headers.get("content-type") || "";
    
    // Parse JSON
    if (contentType.includes("application/json")) {
       const project = await req.json();
       
       // Mass Assignment protection - only allow specific fields
       const safeProject = {
         id: project.id || Date.now().toString(),
         title: String(project.title || ''),
         description: String(project.description || ''),
         tech: Array.isArray(project.tech) ? project.tech.map(String) : [],
         result: String(project.result || ''),
         link: String(project.link || ''),
         imageUrl: String(project.imageUrl || ''),
       };

       const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
       
       if (project.id) {
         const index = data.findIndex((p: any) => p.id === String(project.id));
         if (index !== -1) data[index] = safeProject;
         else data.push(safeProject);
       } else {
         data.push(safeProject);
       }
       fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
       return NextResponse.json({ success: true, project: safeProject });
    }
    
    // Parse FormData (Image Upload included)
    const formData = await req.formData();
    const id = formData.get("id") as string;
    const title = formData.get("title") as string || '';
    const description = formData.get("description") as string || '';
    const result = formData.get("result") as string || '';
    const techString = formData.get("tech") as string || '';
    const link = formData.get("link") as string || '';
    const projectImage = formData.get("projectImage") as File | null;
    
    let imageUrl = formData.get("imageUrl") as string || "";

    if (projectImage && projectImage.name && projectImage.size > 0) {
      // Validate File format & Size
      if (!projectImage.type.startsWith('image/')) {
        return NextResponse.json({ error: 'Invalid file type. Only images allowed.' }, { status: 400 });
      }
      if (projectImage.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: 'File too large. Maximum 5MB.' }, { status: 400 });
      }

      const buffer = Buffer.from(await projectImage.arrayBuffer());
      
      // Prevent Path Traversal by heavily sanitizing filename
      const safeName = projectImage.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const filename = `${Date.now()}-${safeName}`;
      
      // Ensure the path resolves only inside uploadsDir
      const filepath = path.join(uploadsDir, filename);
      if (!filepath.startsWith(uploadsDir)) {
         return NextResponse.json({ error: 'Invalid file path.' }, { status: 400 });
      }

      fs.writeFileSync(filepath, buffer);
      imageUrl = `/uploads/${filename}`;
    }

    const safeProject = {
      id: id ? String(id) : Date.now().toString(),
      title: String(title),
      description: String(description),
      result: String(result),
      tech: techString ? String(techString).split(",").map(t => t.trim()).filter(Boolean) : [],
      link: String(link),
      imageUrl: String(imageUrl)
    };

    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    if (id) {
       const index = data.findIndex((p: any) => p.id === String(id));
       if (index !== -1) data[index] = safeProject;
       else data.push(safeProject);
    } else {
       data.push(safeProject);
    }
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    
    return NextResponse.json({ success: true, project: safeProject });

  } catch (error: any) {
    console.error("Project Save Error:", error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE requires Admin Authorization
export async function DELETE(req: Request) {
  try {
    const isAuth = await checkAuth();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized Access - Missing or Invalid Token' }, { status: 401 });
    }

    initDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    let data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    data = data.filter((p: any) => p.id !== String(id));
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
