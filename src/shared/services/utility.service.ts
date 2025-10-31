import { Injectable } from "@nestjs/common";
import * as jwt from 'jsonwebtoken';
@Injectable()
export class UtilityService {
  createResponse(
    status: "Success",
    message: string,
    data?: any,
    pagination?: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    }
  ): { status: string; message: string; data?: any; pagination?: any } {
    const response: {
      status: string;
      message: string;
      data?: any;
      pagination?: any;
    } = {
      status,
      message,
    };

    if (data !== undefined) {
      response.data = data;
    }

    if (pagination !== undefined) {
      response.pagination = pagination;
    }

    return response;
  }


  normalizeName(name: string): string {
    // First decode HTML entities
    const decodedName = name.replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'");

    // Trim, normalize spaces, and convert to lowercase for consistency
    return decodedName.trim().replace(/\s+/g, ' ').toLowerCase();
  }

  formatDate = (date: Date) => {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };


}
