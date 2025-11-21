import { Router } from 'express';
// ...existing code...
router.get('/listings/sales', authMiddleware, async (req, res) => {
  const userId = (req as any).userId;
  const listingId = req.query.listingId as string | undefined;
  if (!listingId) return res.status(400).json({ error: 'MISSING_LISTING_ID' });
  const listing = await prisma.listing.findUnique({ where: { id: listingId } });
  if (!listing || listing.userId !== userId) return res.status(403).json({ error: 'FORBIDDEN' });
  const sales = await prisma.statsSale.findMany({ where: { listingId }, orderBy: { timestamp: 'asc' } });
  res.json({ listingId, sales });
});

