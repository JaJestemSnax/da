import { Router } from 'express';
// ...existing code...
import { z } from 'zod';
const updateSchema = z.object({ title: z.string().optional(), description: z.string().optional(), price: z.number().optional() });

router.get('/', authMiddleware, async (req, res) => {
  // ...existing code...
  res.json(listings.map(toListingDTO));
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId;
    const id = req.params.id;
    const listing = await prisma.listing.findUnique({ where: { id }, include: { images: true } });
    if (!listing) return res.status(404).json({ error: 'NOT_FOUND' });
    if (listing.userId !== userId) return res.status(403).json({ error: 'FORBIDDEN' });
    res.json(toListingDTO(listing));
  } catch (e: any) { res.status(400).json({ error: e.message }); }
});

router.patch('/:id', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId;
    const id = req.params.id;
    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ error: 'NOT_FOUND' });
    if (listing.userId !== userId) return res.status(403).json({ error: 'FORBIDDEN' });
    const data = updateSchema.parse(req.body);
    const updated = await prisma.listing.update({ where: { id }, data });
    res.json(toListingDTO(await prisma.listing.findUnique({ where: { id }, include: { images: true } })));
  } catch (e: any) { res.status(400).json({ error: e.message }); }
});
