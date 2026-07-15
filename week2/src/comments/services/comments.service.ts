import { CatsRepository } from '../../cats/cats.repository';
import { CommentsCreateDto } from './../dtos/comments.create.dto';
import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Comments } from '../comments.schema';
import { Model } from 'mongoose';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comments.name) private readonly commentsModel: Model<Comments>,
    private readonly catsRepository: CatsRepository,
  ) {}

  async getAllComments() {
    try {
      const comments = await this.commentsModel.find();
      return comments;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async createComment(id: string, commentData: CommentsCreateDto) {
    try {
      const targetCat = await this.catsRepository.findCatByIdWithoutPassword(
        id,
      );
      if (!targetCat) {
        throw new NotFoundException('댓글 대상 고양이를 찾을 수 없습니다.');
      }

      const { contents, author } = commentData;

      const validatedAuthor =
        await this.catsRepository.findCatByIdWithoutPassword(author);
      if (!validatedAuthor) {
        throw new NotFoundException('댓글을 남긴 고양이를 찾을 수 없습니다.');
      }

      const newComment = new this.commentsModel({
        author: validatedAuthor._id,
        contents,
        info: targetCat._id,
      });
      return await newComment.save();
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async plusLike(id: string) {
    try {
      const comment = await this.commentsModel.findById(id);
      if (!comment) {
        throw new NotFoundException('댓글을 찾을 수 없습니다.');
      }

      comment.likeCount += 1;
      return await comment.save();
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }
}
