import { db } from '../../../src/prisma/db';

export async function GET() {
  try {
    const settings = await db.orm.public.StoreSettings.all();

    return Response.json(settings[0] || null);
  } catch (error) {
    console.error('Settings error:', error);

    return Response.json(
      { error: 'Failed to load settings' },
      { status: 500 }
    );
  }
}
export async function POST(request) {
  try {
    const body = await request.json();

    const storeName = body.storeName?.trim();
    const storeEmail = body.storeEmail?.trim();
    const storePhone = body.storePhone?.trim();

    if (!storeName || !storeEmail || !storePhone) {
      return Response.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const existingSettings = await db.orm.public.StoreSettings.all();

    let settings;

    if (existingSettings.length === 0) {
      settings = await db.orm.public.StoreSettings.create({
        storeName,
        storeEmail,
        storePhone,
      });
    } else {
      settings = await db.orm.public.StoreSettings
        .where({ id: existingSettings[0].id })
        .update({
          storeName,
          storeEmail,
          storePhone,
        });
    }

    return Response.json(settings);
  } catch (error) {
    console.error('Save settings error:', error);

    return Response.json(
      { error: 'Failed to save settings' },
      { status: 500 }
    );
  }
}