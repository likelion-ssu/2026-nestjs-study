import { CatsRepository } from 'src/cats/cats.repository';
import { CommentsCreateDto } from './../dtos/comments.create.dto';
import { BadRequestException, Injectable } from '@nestjs/common';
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
      throw new BadRequestException(error.message);
    }
  }

  async createComment(id: string, commentData: CommentsCreateDto) {
    try {
      const targetCat =
        await this.catsRepository.findCatByIdWithoutPassword(id);

      if (!targetCat) {
        throw new BadRequestException('대상 고양이를 찾을 수 없습니다.');
      }

      const { contents, author } = commentData;

      const validatedAuthor =
        await this.catsRepository.findCatByIdWithoutPassword(author.toString());

      if (!validatedAuthor) {
        throw new BadRequestException('작성자를 찾을 수 없습니다.');
      }

      const newComment = new this.commentsModel({
        author: validatedAuthor._id,
        contents,
        info: targetCat._id,
      });

      return await newComment.save();
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error ? error.message : '오류가 발생했습니다.',
      );
    }
  }

  async plusLike(id: string) {
    try {
      const comment = await this.commentsModel.findById(id);

      if (!comment) {
        throw new BadRequestException('댓글이 존재하지 않습니다.');
      }

      comment.likeCount += 1;

      return await comment.save();
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error ? error.message : '오류가 발생했습니다.',
      );
    }
  }
}
