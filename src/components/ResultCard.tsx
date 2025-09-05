'use client';

import { 
  Card, 
  CardActionArea, 
  CardContent, 
  Typography, 
  Chip, 
  Stack, 
  Box
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { UnifiedItem } from '@/lib/schema';
import { formatPrice, formatDate } from '@/lib/utils';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GavelIcon from '@mui/icons-material/Gavel';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface ResultCardProps {
  item: UnifiedItem;
}

export default function ResultCard({ item }: ResultCardProps) {
  return (
    <Card 
      elevation={2} 
      sx={{ 
        height: '100%',
        transition: 'all 0.2s ease-in-out',
        backgroundColor: '#1a1a1e',
        border: '1px solid rgba(159, 200, 44, 0.1)',
        '&:hover': {
          elevation: 4,
          transform: 'translateY(-2px)',
          borderColor: 'rgba(159, 200, 44, 0.3)',
        },
      }}
    >
      <CardActionArea 
        component={Link} 
        href={item.url} 
        target="_blank" 
        rel="noopener noreferrer"
        sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ p: 2, height: '100%' }}>
          {/* Image */}
          <Box
            sx={{
              position: 'relative',
              width: { xs: '100%', sm: 200 },
              height: { xs: 200, sm: 160 },
              flexShrink: 0,
              borderRadius: 2,
              overflow: 'hidden',
              bgcolor: 'grey.100',
            }}
          >
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 600px) 100vw, 200px"
              />
            ) : (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  color: 'rgba(255, 255, 255, 0.5)',
                }}
              >
                <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>No Image</Typography>
              </Box>
            )}
          </Box>

          {/* Content */}
          <CardContent sx={{ p: 0, flex: 1, '&:last-child': { pb: 0 } }}>
            <Stack spacing={1.5} sx={{ height: '100%' }}>
              {/* Title */}
              <Typography 
                variant="subtitle1" 
                fontWeight={600}
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  lineHeight: 1.3,
                  color: '#ffffff',
                }}
              >
                {item.title}
              </Typography>

              {/* Tags */}
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip 
                  label={item.marketplace.toUpperCase()} 
                  size="small" 
                  variant="outlined"
                  sx={{ 
                    backgroundColor: 'rgba(159, 200, 44, 0.1)',
                    borderColor: '#9fc82c',
                    color: '#9fc82c'
                  }}
                />
                {item.auction && (
                  <Chip 
                    icon={<GavelIcon />}
                    label="Auction" 
                    size="small" 
                    color="secondary"
                    variant="outlined"
                  />
                )}
                {!item.auction && (
                  <Chip 
                    icon={<ShoppingCartIcon />}
                    label="Buy Now" 
                    size="small" 
                    color="success"
                    variant="outlined"
                  />
                )}
                {item.condition && (
                  <Chip 
                    label={item.condition} 
                    size="small" 
                    variant="outlined"
                  />
                )}
              </Stack>

              {/* Price */}
              <Box>
                <Typography variant="h6" sx={{ color: '#9fc82c', fontWeight: 700 }}>
                  {formatPrice(item.total ?? item.price, item.currency || 'USD')}
                </Typography>
                
                {item.shipping && item.shipping > 0 && (
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    <LocalShippingIcon sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle', color: 'rgba(255, 255, 255, 0.7)' }} />
                    +{formatPrice(item.shipping)} shipping
                  </Typography>
                )}

                {item.bestOfferAcceptedPrice && (
                  <Typography variant="body2" sx={{ color: '#9fc82c', fontWeight: 600 }}>
                    <CheckCircleIcon sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle', color: '#9fc82c' }} />
                    Accepted offer: {formatPrice(item.bestOfferAcceptedPrice)}
                  </Typography>
                )}
              </Box>

              {/* Seller and timing info */}
              <Stack spacing={0.5} sx={{ mt: 'auto' }}>
                {item.seller && (
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    Seller: <strong>{item.seller}</strong>
                  </Typography>
                )}
                
                {item.endTime && (
                  <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                    Ended: {formatDate(item.endTime)}
                  </Typography>
                )}
                
                {item.location && (
                  <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                    Location: {item.location}
                  </Typography>
                )}
              </Stack>
            </Stack>
          </CardContent>
        </Stack>
      </CardActionArea>
    </Card>
  );
}

