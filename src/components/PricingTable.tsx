import { PriceRule } from '@/lib/data-service';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function PricingTable({ prices }: { prices: PriceRule[] }) {
  const categories = ['weekday', 'weekend', 'holiday'] as const;
  
  return (
    <div className="bg-white rounded-xl border overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead>Day Category</TableHead>
            <TableHead>Before 6 PM</TableHead>
            <TableHead>After 6 PM</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map(cat => {
            const before = prices.find(p => p.dayType === cat && p.timeType === 'before6');
            const after = prices.find(p => p.dayType === cat && p.timeType === 'after6');
            return (
              <TableRow key={cat}>
                <TableCell className="capitalize font-medium">{cat}</TableCell>
                <TableCell>₹{before?.amount}</TableCell>
                <TableCell>₹{after?.amount}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
