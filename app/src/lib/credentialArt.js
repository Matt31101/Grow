/**
 * Arte de la credencial del club GROW para el Lanyard 3D: se dibuja en un
 * canvas offscreen y se devuelve como data URI PNG (Lanyard carga las
 * caras con `new Image()`, data URI no contamina el canvas de three).
 */

const W = 620
const H = 800

function makeCanvas(draw) {
  const canvas = document.createElement("canvas")
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext("2d")
  draw(ctx)
  return canvas.toDataURL("image/png")
}

function leafPath(ctx, x, y, size, rot) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate((rot * Math.PI) / 180)
  ctx.scale(size, size)
  ctx.beginPath()
  const fingers = [-72, -38, 0, 38, 72]
  fingers.forEach((angle, i) => {
    const a = (angle * Math.PI) / 180
    const len = i === 2 ? 1 : 0.78
    const tipX = Math.sin(a) * -len
    const tipY = Math.cos(a) * -len
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(Math.cos(a) * 0.14, Math.sin(a) * 0.14 - len * 0.45, tipX, tipY)
    ctx.quadraticCurveTo(-Math.cos(a) * 0.14, -Math.sin(a) * 0.14 - len * 0.45, 0, 0)
  })
  ctx.fill()
  ctx.restore()
}

function drawFrame(ctx) {
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, "#0e1710")
  bg.addColorStop(1, "#080d09")
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = "rgba(217, 154, 61, 0.4)"
  ctx.lineWidth = 3
  ctx.strokeRect(24, 24, W - 48, H - 48)
}

function wordmark(ctx, x, y, size) {
  ctx.fillStyle = "#f6f5ef"
  ctx.font = `700 ${size}px Archivo, sans-serif`
  ctx.fillText("GROW", x, y)
}

let frontCache = null
let backCache = null
let strapCache = null

export function credentialFront() {
  if (frontCache) return frontCache
  frontCache = makeCanvas((ctx) => {
    drawFrame(ctx)
    wordmark(ctx, 56, 120, 64)
    ctx.fillStyle = "#d99a3d"
    ctx.font = "500 22px Archivo, sans-serif"
    ctx.fillText("CREDENCIAL DE CULTIVADOR", 56, 172)
    leafPath(ctx, W / 2, 420, 130, 0)
    ctx.fillStyle = "#f6f5ef"
    ctx.font = "500 26px Archivo, sans-serif"
    ctx.fillText("SOCIO Nº 001", 56, 640)
    ctx.fillStyle = "rgba(246, 245, 239, 0.6)"
    ctx.font = "400 18px Archivo, sans-serif"
    ctx.fillText("Semillas · Fertilizantes · Iluminación", 56, 680)
    ctx.fillText("Asesoramiento real, de gente que cultiva.", 56, 706)
  })
  return frontCache
}

export function credentialBack() {
  if (backCache) return backCache
  backCache = makeCanvas((ctx) => {
    drawFrame(ctx)
    leafPath(ctx, W / 2, 330, 200, 8)
    ctx.fillStyle = "#f6f5ef"
    ctx.font = "500 30px Archivo, sans-serif"
    ctx.fillText("Cosechá,", W / 2 - 70, 560)
    ctx.fillText("compartí, repetí.", W / 2 - 70, 600)
    ctx.fillStyle = "rgba(246, 245, 239, 0.55)"
    ctx.font = "400 17px Archivo, sans-serif"
    ctx.fillText("grow.uy", W / 2 - 70, 700)
  })
  return backCache
}

export function credentialStrap() {
  if (strapCache) return strapCache
  strapCache = makeCanvas((ctx) => {
    const stripe = 36
    for (let y = 0, i = 0; y < H; y += stripe, i++) {
      ctx.fillStyle = i % 2 === 0 ? "#0e1710" : "#1a5c38"
      ctx.fillRect(0, y, W, stripe)
    }
    ctx.fillStyle = "rgba(217, 154, 61, 0.35)"
    for (let y = stripe / 2; y < H; y += stripe * 2) {
      ctx.fillRect(0, y, W, 4)
    }
  })
  return strapCache
}
