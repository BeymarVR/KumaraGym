import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, plan, message } = body;

    // Validación básica
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Aquí puedes integrar con servicios de email como:
    // - Resend (https://resend.com)
    // - SendGrid
    // - Nodemailer con SMTP
    
    // Por ahora, solo simulamos el envío
    console.log('Contacto recibido:', {
      name,
      email,
      phone,
      plan: plan || 'No especificado',
      message: message || 'Sin mensaje',
      fecha: new Date().toISOString(),
    });

    // Aquí irías el código para enviar email real
    // Ejemplo con Resend:
    /*
    const { Resend } = require('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'K\'umara Gym <onboarding@resend.dev>',
      to: ['info@kumarafitness.com'],
      subject: `Nuevo contacto: ${name}`,
      html: `
        <h2>Nuevo contacto desde la web</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        <p><strong>Plan de interés:</strong> ${plan || 'No especificado'}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message || 'Sin mensaje'}</p>
      `,
    });
    */

    return NextResponse.json(
      { 
        message: 'Mensaje recibido correctamente',
        success: true 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error al procesar contacto:', error);
    return NextResponse.json(
      { error: 'Error al procesar el mensaje' },
      { status: 500 }
    );
  }
}
